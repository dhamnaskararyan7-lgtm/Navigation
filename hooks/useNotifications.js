import { useQuery } from "@tanstack/react-query";

const fetchNotifications = async () => {
  const res = await fetch("/api/notifications");

  if (!res.ok) {
    throw new Error("Failed to fetch notifications");
  }

  return res.json();
};

export default function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: fetchNotifications,
    refetchInterval: 5000,          
    refetchOnWindowFocus: true,     
    staleTime: 3000,                
  });
}
