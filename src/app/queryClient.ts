import { QueryClient, QueryCache } from "@tanstack/react-query";
import { store } from "./store/store";
import { setError } from "./store/uiSlice";

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      store.dispatch(setError(error.message || "Произошла ошибка"));
    },
  }),
  defaultOptions: {
    queries: { staleTime: 30000, retry: 1 },
  },
});
