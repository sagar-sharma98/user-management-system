export const makeUserName = (email, fullName) => {
  const emailPart = email?.split("@")[0] || "";
  const namePart = fullName?.trim().toLowerCase().replace(/\s+/g, "") || "user";
  return (emailPart || namePart).replace(/[^a-z0-9._]/g, "");
};

export const makeRandomPassword = () => {
  const randomPart = Math.random().toString(36).slice(-4);
  return `User@${randomPart}123`;
};

export const getRefreshExpiryDate = () => {
  const refreshDate = new Date();
  refreshDate.setDate(refreshDate.getDate() + 7);
  return refreshDate;
};
