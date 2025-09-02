"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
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
      <div
        style={
          {
            // Example: backgroundColor: "gray",
          }
        }
      >
        <Searchbar />
      </div>
      {"hello Daviel :)"}
    </QueryClientProvider>
  );
}
