// Jest stand-in for src/features/tutor/config.generated.ts: tests never see a real OpenAI key,
// so no test can call the API by accident.
module.exports = { OPENAI_API_KEY: '', OPENAI_MODEL: '' };
