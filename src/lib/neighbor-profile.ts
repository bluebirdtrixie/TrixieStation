const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

function isLeapYear(year: number) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

export function getDaysUntilBirthday(
  month: number,
  day: number,
  today = new Date(),
) {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new RangeError("Birthday month must be an integer from 1 to 12.");
  }

  const maxDay =
    month === 2 ? 29 : new Date(Date.UTC(2000, month, 0)).getUTCDate();
  if (!Number.isInteger(day) || day < 1 || day > maxDay) {
    throw new RangeError("Birthday day is invalid for the selected month.");
  }
  if (Number.isNaN(today.getTime())) {
    throw new RangeError("Today must be a valid date.");
  }

  const year = today.getUTCFullYear();
  const todayAtUtcMidnight = Date.UTC(
    year,
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  const birthdayIn = (candidateYear: number) => {
    const observedDay =
      month === 2 && day === 29 && !isLeapYear(candidateYear) ? 28 : day;
    return Date.UTC(candidateYear, month - 1, observedDay);
  };

  let nextBirthday = birthdayIn(year);
  if (nextBirthday < todayAtUtcMidnight) {
    nextBirthday = birthdayIn(year + 1);
  }

  return (nextBirthday - todayAtUtcMidnight) / DAY_IN_MILLISECONDS;
}
