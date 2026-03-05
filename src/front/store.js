export const initialStore = () => ({
  message: null,
  token: sessionStorage.getItem("token") || null,
  user: null,
});

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_hello":
      return { ...store, message: action.payload };

    case "login":
      sessionStorage.setItem("token", action.payload.token);
      return { ...store, token: action.payload.token };

    case "logout":
      sessionStorage.removeItem("token");
      return { ...store, token: null, user: null };

    case "set_user":
      return { ...store, user: action.payload };

    default:
      throw Error("Unknown action: " + action.type);
  }
}
