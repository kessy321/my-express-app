function workingTime(req, res, next) {
  const now = new Date();

  const day = now.getDay();   // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkHour) {
    next(); // allow page to load
  } else {
    res.send("<h1>Sorry 😭 Website only works Mon–Fri, 9am–5pm</h1>");
  }
}

module.exports = workingTime;