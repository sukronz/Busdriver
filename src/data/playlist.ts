export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  youtubeId: string;
  duration: string; // e.g. "4:15"
  coverUrl: string;
  tag?: string;
}

export const BUS_DRIVER_PLAYLIST: Track[] = [
  {
    id: "1",
    title: "Main Nikla Gaddi Leke",
    artist: "Udit Narayan (Gadar)",
    album: "Gadar: Ek Prem Katha",
    youtubeId: "vD23SscHk-s",
    duration: "5:26",
    coverUrl: "https://img.youtube.com/vi/vD23SscHk-s/hqdefault.jpg",
    tag: "HR Roadways Favorite"
  },
  {
    id: "2",
    title: "Chaiyya Chaiyya",
    artist: "Sukhwinder Singh, Sapna Awasthi",
    album: "Dil Se..",
    youtubeId: "PQmrmUSCx04",
    duration: "6:54",
    coverUrl: "https://img.youtube.com/vi/PQmrmUSCx04/hqdefault.jpg",
    tag: "Roof Top Classic"
  },
  {
    id: "3",
    title: "Pardesi Pardesi",
    artist: "Kumar Sanu, Alka Yagnik",
    album: "Raja Hindustani",
    youtubeId: "d0G-2-zU6_w",
    duration: "7:31",
    coverUrl: "https://img.youtube.com/vi/d0G-2-zU6_w/hqdefault.jpg",
    tag: "Night Highway Special"
  },
  {
    id: "4",
    title: "Tum To Thehre Pardesi",
    artist: "Altaf Raja",
    album: "Tum To Thehre Pardesi",
    youtubeId: "yO0vU_n97mI",
    duration: "7:45",
    coverUrl: "https://img.youtube.com/vi/yO0vU_n97mI/hqdefault.jpg",
    tag: "Ultimate Bus Anthem"
  },
  {
    id: "5",
    title: "Jhalak Dikhhla Ja",
    artist: "Himesh Reshammiya",
    album: "Aaksar",
    youtubeId: "WwN_yNsy4f4",
    duration: "5:12",
    coverUrl: "https://img.youtube.com/vi/WwN_yNsy4f4/hqdefault.jpg",
    tag: "High Bass Booster"
  },
  {
    id: "6",
    title: "Tunak Tunak Tun",
    artist: "Daler Mehndi",
    album: "Tunak Tunak Tun",
    youtubeId: "vTIIMJ9tUc8",
    duration: "4:12",
    coverUrl: "https://img.youtube.com/vi/vTIIMJ9tUc8/hqdefault.jpg",
    tag: "Express Speed Banger"
  },
  {
    id: "7",
    title: "Ek Sanam Chahiye Aashiqui Ke Liye",
    artist: "Kumar Sanu",
    album: "Aashiqui",
    youtubeId: "5y4jVqCqGfA",
    duration: "6:12",
    coverUrl: "https://img.youtube.com/vi/5y4jVqCqGfA/hqdefault.jpg",
    tag: "Retro 90s Vibe"
  },
  {
    id: "8",
    title: "Dhoom Machale",
    artist: "Sunidhi Chauhan",
    album: "Dhoom",
    youtubeId: "3m0x-0j4VmA",
    duration: "6:17",
    coverUrl: "https://img.youtube.com/vi/3m0x-0j4VmA/hqdefault.jpg",
    tag: "Fast Track"
  },
  {
    id: "9",
    title: "Subah Se Shaam Tak",
    artist: "Udit Narayan, Sadhana Sargam",
    album: "Mohra",
    youtubeId: "77m6_u5_58g",
    duration: "5:22",
    coverUrl: "https://img.youtube.com/vi/77m6_u5_58g/hqdefault.jpg",
    tag: "Driver's Selection"
  },
  {
    id: "10",
    title: "Dil Luteya",
    artist: "Jazzy B, Apache Indian",
    album: "Romeo",
    youtubeId: "6zZ5lWzXyN4",
    duration: "4:38",
    coverUrl: "https://img.youtube.com/vi/6zZ5lWzXyN4/hqdefault.jpg",
    tag: "Punjabi Bus Banger"
  },
  {
    id: "11",
    title: "O O Jaane Jaana",
    artist: "Kamaal Khan",
    album: "Pyaar Kiya To Darna Kya",
    youtubeId: "2v-sE5-0Lh0",
    duration: "5:45",
    coverUrl: "https://img.youtube.com/vi/2v-sE5-0Lh0/hqdefault.jpg",
    tag: "Classic Hit"
  },
  {
    id: "12",
    title: "Kala Chashma",
    artist: "Amar Arshi, Badshah, Neha Kakkar",
    album: "Baar Baar Dekho",
    youtubeId: "k4yXQkG2s1E",
    duration: "3:07",
    coverUrl: "https://img.youtube.com/vi/k4yXQkG2s1E/hqdefault.jpg",
    tag: "Party Express"
  }
];
