export interface CarnavalProps {
  id: number;
  title: string;
  description: string;
  date_time: string;
  address: string;
  complete_address: string;
  city: string;
  neighborhood: string;
  price: string;
  event_url: string;
}

export interface CarnavalResponseProps {
  data: CarnavalProps[];
  links: {
    first: string;
    last: string;
    prev: null | string;
    next: null | string;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: { url: null | string; label: string; active: boolean }[];
    path: "https://apis.codante.io/api/bloquinhos2025/agenda";
    per_page: number;
    to: number;
    total: number;
  };
}
