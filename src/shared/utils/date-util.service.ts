export class DateUtilService {
  /**
   * Calculates the difference between two dates and returns the result in days, hours, and minutes.
   *
   * @param {Date} startDate - The starting date of the interval.
   * @param {Date} endDate - The ending date of the interval.
   * @return {{days: number, hours: number, minutes: number}} An object containing the difference in days, hours, and minutes.
   */
  getDateDiff(
    startDate: Date,
    endDate: Date,
  ): { days: number; hours: number; minutes: number } {
    const diffMs = Math.abs(endDate.getTime() - startDate.getTime());

    const days = Math.floor(diffMs / 1000 / 60 / 60 / 24);
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / 1000 / 60 / 60);
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / 1000 / 60);

    return { days, hours, minutes };
  }

  /**
   * Determines if the given start date is within the next 24 hours.
   *
   * @param {Date} startDate - The start date to evaluate.
   * @return {boolean} True if the start date is within the next 24 hours, false otherwise.
   */
  isUrgent(startDate: Date): boolean {
    const now = new Date();
    const diffMs = startDate.getTime() - now.getTime();
    const diffHours = diffMs / 1000 / 60 / 60;

    return diffHours > 0 && diffHours <= 24;
  }

  /**
   * Determines if the given time range specified by the start and end dates falls completely within standard working hours (09:00 to 17:00).
   *
   * @param {Date} startDate - The start date and time of the time range to check.
   * @param {Date} endDate - The end date and time of the time range to check.
   * @return {boolean} True if the time range is within working hours and the start time is before the end time, false otherwise.
   */
  isBetweenWorkingHours(startDate: Date, endDate: Date): boolean {
    const startTotalMinutes = this.toMinutes(startDate);
    const endTotalMinutes = this.toMinutes(endDate);

    const WORK_START = 9 * 60; // 09:00
    const WORK_END = 17 * 60; // 17:00

    return (
      startTotalMinutes >= WORK_START &&
      endTotalMinutes <= WORK_END &&
      startTotalMinutes < endTotalMinutes
    );
  }

  /**
   * Converts the given date to its equivalent total minutes since the start of the day.
   *
   * @param date The Date object representing the specific time to be converted.
   * @return The total number of minutes since the beginning of the day.
   */
  toMinutes(date: Date): number {
    return date.getHours() * 60 + date.getMinutes();
  }
}
