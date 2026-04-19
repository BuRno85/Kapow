import { Product } from './types';

export const PRODUCTS: Product[] = [
  // Figures
  {
    id: 'f1',
    name: 'Classic Katana DP',
    price: 24.99,
    image: 'https://i.pinimg.com/736x/04/d8/2c/04d82c25e83c84471debbf1862373dc9.jpg',
    category: 'figures',
    badge: 'NEW',
    badgeType: 'new'
  },
  {
    id: 'f2',
    name: 'Merc with a Mouth Mini',
    price: 18.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC63cRBh1LK5yPM-tds8DFbbFy83StfjADkpfu6kao9_kfbBQUCjSeePDc_W4UNcb6L0SmtdYvI_12kbdQR45eKElwcLuyIGb2toCKiR4yqZlOQ4gODCInbq7stdeaA6ZB_Qypn0dWqHjk919Ja25mLE12oVjQjgW0EQuKnyIcnZCzjaj2bHrvFgt3646ipR3EUaS6643Ey--8EZMtOjlXo2vH1qAWHa-843YREHWfeWU5g9MnMbujQWoVwcNMfsw3f9rOPl94nT8fH',
    category: 'figures',
    badge: 'HOT',
    badgeType: 'hot'
  },
  // Plushies
  {
    id: 'p1',
    name: 'Cuddlepool Deluxe',
    price: 34.99,
    originalPrice: 49.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA33eWP9D5SekJPyzTl9FybqQR3PuNrKAF577PrH2j7VDsHFXYJf4LVroiDKiYMuqYMZjkCfgt1AQXwxkZ83arQzpNY_7QE9jbbkVn2pxZzHvqRd8TSUBpuds5NUgGC7O3F_LSeTA5gFHKVleTGXfrc_CgFI5uZ47IFh6UPvqs10bhx01vnUf8wf35eJOywXCUnkR6E6GydlRC8Z0Kc85lz6qLCbrYb4juPB1v7ozw9H9gK_iAChnfn70UrV3T9DwmfXMSfNEsOjO_4',
    category: 'plushies',
    badge: 'Limited Edition',
    badgeType: 'limited',
    rating: 4.9
  },
  {
    id: 'p2',
    name: 'Merc-Mallow',
    price: 19.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtva94lpddofjA8d-lB9-u37VQoNBzqi5t2Zw_7prdWQI8lWO2yLCW0jWTXZWD74O6dK_zWssURdaUztfBi50D98GVQd_bTnDwdJLG53AeHpE9K-LFE4vHUL2h3esnD5rLFj_4CJJG93obcY62rEXu6Y7HUD8eiovvl8SY-_tniu0tojkEJzUybZv_GI8qFdsjcj8ElKjEToQs2QTU3nEfalD0xghpGkf1PkSQubSwvvK6p0D9l5p4mlUaVGksYmJ32OGtwiyrMee9',
    category: 'plushies',
    badge: 'POPULAR'
  },
  {
    id: 'p3',
    name: 'Kidpool Mini',
    price: 12.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRO71l5dCz4aK0SqocOOG9cjFhO5LGI9jblT3G8oMtZUTevnwBJVbvLmk_kyJ3cesjyT7tbXshPn9gt8zzdOqM24gV74C5izdFoRHTtp5QQORWMIv7nBMvcvahHupgO8bFQAowycq72p4XfnDZRt_Krevafk8Pt-DFWozeZBWaxLtJEsfCgAwb-jSffPseQc3jDpXdvTny_Iydzx7xTzhFdnMt6MQSTy5TVRKnFReB2AbKsXky6bP108ZXu0ssiFLPsOisrxJ_1jqn',
    category: 'plushies',
    badge: 'AGES 3+'
  },
  // Games
  {
    id: 'g1',
    name: 'Maximum Chaos 1k Puzzle',
    price: 24.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnxdwi2HFFwrnH4GdeHHAWYgna43XguY5gd3-7xjpimrPvQZDbFWAX8f3f3ogHNPMshcA0dQppw_DBS9hw-ywUs1oiBvCb6B9EMQd9uW4FluU9iPdzSmlwp44kK_pG-62e4vobGp_qbORCzcDVvhDWrUobJ91gZnYDAIvehziBYGfUvrUSGrUG5-74_BZ1OMFGzV9Yhu0Ai5KrXuFjvhswxsYQOuGSRBNd4JZKk-PPnFSHtCs9oRyYFROclNo0wc29dE4K9tMLSL5F',
    category: 'games',
    description: 'Assemble the madness with original cover art.'
  },
  {
    id: 'g2',
    name: 'Chimichanga Chaos Card Game',
    price: 29.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJjRxaqHCKmrFyCIjL7e7ofX04dtDZ6XjJ_v8wkWtUJrOv5zOYq1c2Cph_zCvfO5L5lDI8r-A07farJshdf7Ghpy83EnAN9aVucsbswJ8fY7eTQhCZkkqVtdZXvHLA11tDxqXLY_j-bJEDJexliNADDJsrM7UKpjZHuTPPNr7329mHmcwK9wE87u6N_F75DKaISe-NKghTwmy8NuJlIb5pwdBdkpPDs3dAEBBkGFSF3dLZ9-3Ni5u9zWmDfHcYhXNxo05DsVvI-PqR',
    category: 'games',
    badge: 'Exclusive Drop',
    description: 'Strategy, chaos, and probably too many explosions.'
  }
];
