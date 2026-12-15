import { analyzeMessage } from "./analyzeMessage";
test("explains warning signs and caps the score", () => {
  const result = analyzeMessage("URGENT account blocked. Scan QR code to receive refund and send your OTP to http://fake.xyz");
  expect(result.level).toBe("High");
  expect(result.score).toBeLessThanOrEqual(10);
  expect(result.matches.map((match) => match.id)).toEqual(expect.arrayContaining(["urgency", "secret", "link"]));
});
test("does not call a message with no matching rules safe", () => {
  const result = analyzeMessage("Please check the official app when convenient.");
  expect(result.level).toBe("Low");
  expect(result.recommendation).toMatch(/does not prove/);
});

test.each([
  ["Your KYC expired. Update KYC immediately or the account will be blocked.", "kyc"],
  ["You are under digital arrest; transfer money now.", "arrest"],
  ["Install this APK to receive your parcel.", "apk"],
  ["Part-time task job: recharge your wallet with a deposit to unlock commission.", "task_fee"],
  ["Refund ke liye QR scan karo aur apna UPI PIN turant batao.", "qr"],
  ["केवाईसी अपडेट तुरंत करें वरना खाता बंद हो जाएगा", "kyc"],
  ["डिजिटल अरेस्ट के लिए पैसे भेजें", "arrest"],
  ["रिफंड के लिए क्यूआर स्कैन करें", "qr"],
  ["अपना ओटीपी भेजें", "secret"],
])("recognises selected Indian scam pattern: %s", (message, id) => {
  expect(analyzeMessage(message).matches.map((item) => item.id)).toContain(id);
});

test("mentions of an OTP are indicators even in safe advice, not a verdict", () => {
  const result = analyzeMessage("Never share your OTP with anyone.");
  expect(result.matches.some((match) => match.id === "secret")).toBe(true);
  expect(result.recommendation).toMatch(/Verify/);
});
