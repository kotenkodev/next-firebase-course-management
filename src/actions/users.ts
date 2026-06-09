export const createUser = async (
  email: string,
  password: string,
  admin: boolean,
  idToken: string,
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_FIREBASE_API}/createUser`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ email, password, admin }),
      },
    );
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data);
    }

    return data;
  } catch (error) {
    throw new Error("Failed to create user");
  }
};
