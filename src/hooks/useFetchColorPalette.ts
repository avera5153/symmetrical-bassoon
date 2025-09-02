import { ColorMagicPallete } from "@/utils/ColorMagic.utils";
import { useQuery } from "@tanstack/react-query";

type input = {
  query: string;
};

export function useFetchColorPalette({ query }: input): {
  status: "pending" | "error" | "success";
  data: ColorMagicPallete[] | undefined;
  error: unknown;
} {
  const { status, data, error } = useQuery({
    queryKey: ["color-palette"],
    queryFn: async () => {
      const data = (await fetch(
        'https://colormagic.app/api/palette/search?q="blue"}'
      )) as unknown as ColorMagicPallete[];

      return data;
    },
  });

  return { status, data, error };
}
