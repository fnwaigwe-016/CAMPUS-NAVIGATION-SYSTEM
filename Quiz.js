function getMonthName(months) {
    const monthsList = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return monthsList[months - 1] || "Invalid Month";
}
module.exports = getMonthName;