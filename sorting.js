function sortUsers(users, column, direction) {
  return [...users].sort((a, b) => {
    const modifier = direction === "asc" ? 1 : -1;
    if (column === "name") return modifier * a.name.localeCompare(b.name);
    if (column === "joinDate") return modifier * (new Date(a.joinDate) - new Date(b.joinDate));
    if (column === "activity") return modifier * (a.activityScore - b.activityScore);
    return 0;
  });
}

module.exports = { sortUsers };
