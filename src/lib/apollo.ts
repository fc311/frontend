import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";

// const httpLink = new HttpLink({
//   uri: "https://transportation-management-app-poc-backend.onrender.com/graphql",
// });

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_GRAPHQL_ENDPOINT,
});

const authLink = setContext((_, { headers }) => {
  const role = localStorage.getItem("user-role") ?? "admin";

  return {
    headers: {
      ...headers,
      "x-user-role": role,
    },
  };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
