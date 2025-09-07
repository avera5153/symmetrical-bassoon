"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import Backgroundcolor from "../Components/background";
import Searchbar from "../Components/searchbar";

const queryClient = new QueryClient();

/*
  1. Center the search bar 200px above center + horizontally
  2. Make search bar bigger
  3. Add a soft background to the page
*/

export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <Backgroundcolor />
        <Searchbar />
      </div>
      {"hello Daviel :)"}
    </QueryClientProvider>
  );
}
