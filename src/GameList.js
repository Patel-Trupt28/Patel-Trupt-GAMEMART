import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext';
import './GameList.css';

const games = [
  { 
    id: 1, 
    title: "Cyberpunk 2077", 
    price: 2599, 
    wiki: "https://en.wikipedia.org/wiki/Cyberpunk_2077", 
    img: "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg" 
  },
  { 
    id: 2, 
    title: "God of War", 
    price: 3199,
    wiki: "https://en.wikipedia.org/wiki/God_of_War_(2005_video_game)", 
    img: "https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg" 
  },
  { 
    id: 3, 
    title: "EA Sports FC 24", 
    price: 3899, 
    wiki: "https://en.wikipedia.org/wiki/EA_Sports_FC_24", 
    img: "https://th.bing.com/th/id/OIP.TXJialflAY7No4UnBHNwbgHaLH?w=120&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 4, 
    title: "Assassin’s Creed Shadows", 
    price: 3599, 
    wiki: "https://en.wikipedia.org/wiki/Assassin%27s_Creed_Shadows", 
    img: "https://th.bing.com/th/id/OIP.VpenF5_BTbYkFqdpC3f9GgHaHa?w=155&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 5, 
    title: "Monster Hunter Wilds", 
    price: 2699, 
    wiki: "https://en.wikipedia.org/wiki/Monster_Hunter_Wilds", 
    img: "https://th.bing.com/th/id/OIP.TAt-uR8HRFSMBJoCsAbEswHaLH?w=124&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 6, 
    title: "Clair Obscur: Expedition 33", 
    price: 2099, 
    wiki: "https://en.wikipedia.org/wiki/Clair_Obscur:_Expedition_33", 
    img: "https://th.bing.com/th/id/OIP.RL2428rpKH46kiUSqgjXzAHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 7, 
    title: "Avowed", 
    price: 2899, 
    wiki: "https://en.wikipedia.org/wiki/Avowed", 
    img: "https://th.bing.com/th/id/OIP.YZX-Cef5rhwj0Z9KPjLaAgHaOG?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 8, 
    title: "Dune Awakening", 
    price: 2499, wiki: "https://en.wikipedia.org/wiki/Dune_(franchise)", 
    img: "https://th.bing.com/th/id/OIP.GJg41LTFB8hiryiQhhQtqwHaNK?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 9, 
    title: "Death Stranding 2", 
    price: 3399, 
    wiki: "https://en.wikipedia.org/wiki/Death_Stranding_2", 
    img: "https://th.bing.com/th/id/OIP.VitYJyQKV_PB2s9bcbhRfAHaMa?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { 
    id: 10,
    title: "Split Fiction", 
    price: 1799, 
    wiki: "https://en.wikipedia.org/wiki/Split_Fiction", 
    img: "https://th.bing.com/th/id/OIP.51bbXhItUAk60wKklWcVfAHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { 
    id: 11, 
    title: "Elden Ring Nightreign", 
    price: 1899,
    wiki: "https://en.wikipedia.org/wiki/Elden_Ring", 
    img: "https://th.bing.com/th/id/OIP.9W97gveQGoA5q158dWzZnAAAAA?w=121&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 12, 
    title: "Donkey Kong Bananza",
    price: 2099,
    wiki: "https://en.wikipedia.org/wiki/Donkey_Kong", 
    img: "https://th.bing.com/th/id/OIP.VN8Pva0zlDZMqI3BX4N2-AHaKX?w=126&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 13, 
    title: "Kingdom Come Deliverance 2",
    price: 899, 
    wiki: "https://en.wikipedia.org/wiki/Kingdom_Come:_Deliverance", 
    img: "https://th.bing.com/th/id/OIP.Hw2POktedbEY6Gd8zSTgvAHaKc?w=116&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 14, 
    title: "The Last of Us Part II Remastered",
    price: 699, 
    wiki: "https://en.wikipedia.org/wiki/The_Last_of_Us_Part_II", 
    img: "https://static1.srcdn.com/wordpress/wp-content/uploads/2024/01/the-last-of-us-part-2-remastered-game-poster.jpg" 
  },
  { 
    id: 15, 
    title: "Mario Kart World",
    price: 1999, 
    wiki: "https://en.wikipedia.org/wiki/Mario_Kart", 
    img: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/be862cb3-505a-4070-b2ae-a4f6c105a8f4/dec41jw-92fb99d3-3de6-4667-aaca-84ef0530b638.jpg/v1/fill/w_734,h_1088,q_70,strp/mario_kart_world_poster_by_mariorainbow6_dec41jw-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTMwNCIsInBhdGgiOiJcL2ZcL2JlODYyY2IzLTUwNWEtNDA3MC1iMmFlLWE0ZjZjMTA1YThmNFwvZGVjNDFqdy05MmZiOTlkMy0zZGU2LTQ2NjctYWFjYS04NGVmMDUzMGI2MzguanBnIiwid2lkdGgiOiI8PTg4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.-IulUSN3fHQo-3eewJManarFpb9LDsJF-J-GXA4UzNQ" 
  },
  { 
    id: 16, 
    title: "Blue Prince",
    price: 999, 
    wiki: "https://en.wikipedia.org/wiki/Blue_Prince_(video_game)", 
    img: "https://th.bing.com/th/id/OIP.GIwHo0iIZ05bXZlGcXelowHaHa?w=181&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 17, 
    title: "Wanderstop",
    price: 899, 
    wiki: "https://en.wikipedia.org/wiki/Wanderstop",
    img: "https://th.bing.com/th/id/OIP.hLnMaNnSmD1Wxp-3cv8wHgHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 18, 
    title: "Two Point Museum",
    price: 699, 
    wiki: "https://en.wikipedia.org/wiki/Two_Point_Museum", 
    img: "https://th.bing.com/th/id/OIP.25ZBMoUqxqaTxgD3snqKigHaNK?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { 
    id: 19, 
    title: "The Alters",
    price: 499, 
    wiki: "https://en.wikipedia.org/wiki/The_Alters", 
    img: "https://th.bing.com/th/id/OIP.INlcFm-NyPARyMMi-QJGCQHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 20, 
    title: "Schedule I",
    price: 799, 
    wiki: "https://en.wikipedia.org/wiki/Schedule_I_(video_game)", 
    img: "https://th.bing.com/th/id/OIP.jtSCfZaey9i7qJ78eu25HwHaLH?w=204&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 21, 
    title: "The Legend of Zelda: Tears of the Kingdom",
    price: 699,
    wiki: "https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_Tears_of_the_Kingdom", 
    img: "https://th.bing.com/th/id/OIP.591kGh7QYGkdvFVxRmkF9gHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 22, 
    title: "Ghost of Yōtei",
    price: 499,
    wiki: "https://en.wikipedia.org/wiki/Ghost_of_Yōtei", 
    img: "https://th.bing.com/th/id/OIP.6cTH4BJ3ws_xVO4DA0v1vwHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 23, 
    title: "Hollow Knight: Silksong",
    price: 599,
    wiki: "https://en.wikipedia.org/wiki/Hollow_Knight:_Silksong", 
    img: "https://th.bing.com/th/id/OIP.ExhoOWnxnKFg4ONgP0siCgHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 24, 
    title: "Black Myth: Wukong",
    price: 1699,
    wiki: "https://en.wikipedia.org/wiki/Black_Myth:_Wukong", 
    img: "https://th.bing.com/th/id/OIP.IBOSgIhW54b-zhopttPXpAHaJ4?w=119&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 25, 
    title: "Like a Dragon: Pirate Yakuza in Hawaii",
    price: 3010, 
    wiki: "https://en.wikipedia.org/wiki/Like_a_Dragon:_Pirate_Yakuza_in_Hawaii",
    img: "https://th.bing.com/th/id/OIP.CpVxp8duTKpAWuCD8IgTkQHaJO?w=87&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 26, 
    title: "F1 25",
    price: 1899, 
    wiki: "https://en.wikipedia.org/wiki/EA_Sports_FC_25", 
    img: "https://th.bing.com/th/id/OIP.mJGUHcnkxiAg_oElpXlEYAHaLH?w=121&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 27, 
    title: "Grounded 2",
    price: 1999, 
    wiki: "https://en.wikipedia.org/wiki/Grounded_(video_game)", 
    img: "https://th.bing.com/th/id/OIP.JkUvpBkHmJ6wxla2osRcegHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 28, 
    title: "Gears of War: Reloaded",
    price: 999,
    wiki: "https://en.wikipedia.org/wiki/Gears_of_War", 
    img: "https://th.bing.com/th/id/OIP.C-tlK_XxEndRvn0ErFGtwwHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 29, 
    title: "Final Fantasy XVI", 
    price: 1299,
    wiki: "https://en.wikipedia.org/wiki/Final_Fantasy_XVI", 
    img: "https://th.bing.com/th/id/OIP.mqJhEK1s3iYDLFYh4dGvVQHaHa?w=193&h=193&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 30, 
    title: "Marvel's Spider‑Man 2",
    price: 2399, 
    wiki: "https://en.wikipedia.org/wiki/Marvel%27s_Spider-Man_2", 
    img: "https://th.bing.com/th/id/OIP.dlh4woZ9vM4uqSgGBY4TVgHaLF?w=126&h=189&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 31, 
    title: "Stellar Blade", 
    price: 1999,
    wiki: "https://en.wikipedia.org/wiki/Stellar_Blade", 
    img: "https://th.bing.com/th/id/OIP._guTOTIyw9sbKf92lLjjPgHaKc?w=125&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 32, 
    title: "Astro Bot",
    price: 2999,
    wiki: "https://en.wikipedia.org/wiki/Astro_Bot", 
    img: "https://th.bing.com/th/id/OIP.xzLcwSqj2dv_DrpVxkIaPQHaHa?w=165&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 33, 
    title: "Citizen Sleeper 2",
    price: 999,
    wiki: "https://en.wikipedia.org/wiki/Citizen_Sleeper", 
    img: "https://th.bing.com/th/id/OIP.7GVLchhfU7Mi6R_1CYigAwHaLH?w=116&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 34, 
    title: "Tomb Raider IV–VI Remastered",
    price: 799,
    wiki: "https://en.wikipedia.org/wiki/Tomb_Raider", 
    img: "https://th.bing.com/th/id/OIP.Nhg72LaTiX7N7ZFeOaxhIwHaHa?w=152&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
    },
  { 
    id: 35, 
    title: "Indiana Jones and the Great Circle",
    price: 999,
    wiki: "https://en.wikipedia.org/wiki/Indiana_Jones", 
    img: "https://th.bing.com/th/id/OIP.dSQF24dWOpF0E23kKHVOBwHaKi?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 36, 
    title: "Rematch",
    price: 499,
    wiki: "https://en.wikipedia.org/wiki/Rematch_(video_game)", 
    img: "https://th.bing.com/th/id/OIP.Wq9nI0onYs12SK4o97H0bQHaHa?w=159&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 37, 
    title: "Wuchang: Fallen Feathers",
    price: 399,
    wiki: "https://en.wikipedia.org/wiki/Wuchang:_Fallen_Feathers", 
    img: "https://th.bing.com/th/id/OIP.HsJaC5EINdm9bECEorkWSgHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 38, 
    title: "Killing Floor 3",
    price: 2999,
    wiki: "https://en.wikipedia.org/wiki/Killing_Floor", 
    img: "https://th.bing.com/th/id/OIP.a5-TL-BGPD6bzgbcCo5H3QHaKd?w=132&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 39, 
    title: "Super Mario Party Jamboree",
    price: 1499,
    wiki: "https://en.wikipedia.org/wiki/Super_Mario_Party",
    img: "https://th.bing.com/th/id/OIP.S8NHt-HbsfhPOXVzZxB4zwHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 40, 
    title: "Ninja Gaiden: Ragebound",
    price: 999,
    wiki: "https://en.wikipedia.org/wiki/Ninja_Gaiden", 
    img: "https://th.bing.com/th/id/OIP.XRQar3dhpSjZ1Y03wO7Y5wHaLH?w=119&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 41, 
    title: "Fantasy Life i",
    price: 499,
    wiki: "https://en.wikipedia.org/wiki/Fantasy_Life", 
    img: "https://th.bing.com/th/id/OIP.lmjG_PDNCmyF-VSgiZWbjgHaHa?w=152&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 42, 
    title: "Duck Detective",
    price: 1299,
    wiki: "https://en.wikipedia.org/wiki/Duck_Detective", 
    img: "https://th.bing.com/th/id/OIP.emW6vH8h8YWM2WKunZFHhQHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 43, 
    title: "Mecha Break",
    price: 1199,
    wiki: "https://en.wikipedia.org/wiki/Mecha_Break", 
    img: "https://th.bing.com/th/id/OIP.hQNi6L-7arQl4e1-UWJM-gHaHa?w=158&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 44, 
    title: "Wildgate",
    price: 1099,
    wiki: "https://en.wikipedia.org/wiki/Wildgate", 
    img: "https://th.bing.com/th/id/OIP.vAlTJRCn2KzH20_rBO01fgHaLH?w=116&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 45, 
    title: "Wheel World",
    price: 999,
    wiki: "https://en.wikipedia.org/wiki/Wheel_World", 
    img: "https://th.bing.com/th/id/OIP.9q2NrW69C3X_X8w-9KNeqwHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 46, 
    title: "Dying Light: The Beast",
    price: 1499,
    wiki: "https://en.wikipedia.org/wiki/Dying_Light", 
    img: "https://th.bing.com/th/id/OIP.HsGbCsEnEfOZibOoVGGhpQHaHa?w=165&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 47, 
    title: "Discounty", 
    price: 999,
    wiki: "https://en.wikipedia.org/wiki/Discounty", 
    img: "https://th.bing.com/th/id/OIP.5-gzozp-sUnc0j9GXJBDFwHaNK?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 48, 
    title: "Mafia: The Old Country",
    price: 1299,
    wiki: "https://en.wikipedia.org/wiki/Mafia_(series)", 
    img: "https://th.bing.com/th/id/OIP.6bcgXmVsEs4vuhgfZ3qtfQHaJk?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 49, 
    title: "Fable (upcoming)",
    price: 999,
    wiki: "https://en.wikipedia.org/wiki/Fable_(video_game_series)", 
    img: "https://th.bing.com/th/id/OIP.tPEkyAAkS-Pv4gylobL4nAHaLH?w=119&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
  { 
    id: 50, 
    title: "The Outer Worlds 2",
    price: 1499,
    wiki: "https://en.wikipedia.org/wiki/The_Outer_Worlds_2", 
    img: "https://th.bing.com/th/id/OIP.UVLpGDzCHp3vPXpdhkYOCwHaLH?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" 
  },
];

const GameList = ({ searchQuery, onNoResults }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [filteredGames, setFilteredGames] = useState(games);
  const [noResults, setNoResults] = useState(false);

  // Track login attempts for redirect behavior
  const [loginAttemptCount, setLoginAttemptCount] = useState(() => {
    const count = localStorage.getItem('loginAttemptCount');
    return count ? parseInt(count, 10) : 0;
  });

  useEffect(() => {
    if (!searchQuery) {
      setFilteredGames(games);
      setNoResults(false);
      if (onNoResults) onNoResults(false);
    } else {
      const filtered = games.filter((game) =>
        game.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredGames(filtered);
      const noRes = filtered.length === 0;
      setNoResults(noRes);
      if (onNoResults) onNoResults(noRes);
    }
  }, [searchQuery, onNoResults]);

  const handleAddToCart = (game) => {
    // Check if user is already logged in
    const user = localStorage.getItem('user');
    
    if (user) {
      // User is logged in, proceed with adding to cart
      addToCart(game);
    } else {
      // User is not logged in, handle redirect based on attempt count
      const currentCount = loginAttemptCount;
      
      if (currentCount === 0) {
        // First attempt - redirect to signup and store pending cart item
        localStorage.setItem('loginAttemptCount', '1');
        localStorage.setItem('pendingCartItem', JSON.stringify(game));
        setLoginAttemptCount(1);
        navigate('/signup');
      } else {
        // Second and subsequent attempts - redirect to login
        localStorage.setItem('loginAttemptCount', (currentCount + 1).toString());
        setLoginAttemptCount(currentCount + 1);
        navigate('/login');
      }
    }
  };

  return (
    <div className="game-grid-container">
      {noResults ? (
        <div className="no-results-alert" style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
          <p>No games found in our store matching your search.</p>
        </div>
      ) : (
        filteredGames.map((game) => {
          return (
            <div className="game-card list-item" key={game.id} style={{ display: 'flex', flexDirection: 'column' }}>
              <img
                src={game.img}
                alt={game.title}
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/180x250?text=Image+Not+Found";
                }}
              />
              <div className="game-info">
                <h3>
                  <a href={game.wiki} target="_blank" rel="noopener noreferrer">
                    {game.title}
                  </a>
                </h3>
                <p className="price">Price: ₹{(game.price / 1).toFixed(2)}</p>
                <button onClick={() => handleAddToCart(game)}>Add to Cart</button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default GameList;
