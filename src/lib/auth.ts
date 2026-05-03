export const loginWithEmail = async (email: string, password: string) => {
  await new Promise((res) => setTimeout(res, 800));

  if (email === "test@test.com" && password === "1234") {
    return true;
  } else {
    throw new Error("Invalid credentials");
  }
};

export const loginWithGoogle = async () => {
  await new Promise((res) => setTimeout(res, 800));
  return true;
};