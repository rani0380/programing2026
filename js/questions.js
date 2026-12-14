const questions = (window.questionBanks || []).flatMap((bank) =>
  bank.questions.map((question) => ({
    ...question,
    year: bank.year,
    round: bank.round,
    examTitle: bank.title,
    examLabel: bank.label || `${bank.year}년 ${bank.round}회`,
    isMock: Boolean(bank.mock)
  }))
);
