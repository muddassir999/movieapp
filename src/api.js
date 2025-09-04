const moviesBaseUrl = process.env.REACT_APP_MOVIES_URL;
const moviesApiKey = process.env.REACT_APP_MOVIES_KEY;
const tvBaseUrl = process.env.REACT_APP_TV_URL;
console.log(moviesBaseUrl);
console.log(moviesApiKey);
console.log(tvBaseUrl);

if (!moviesBaseUrl || !moviesApiKey || !tvBaseUrl) {
  console.log("api is failed");
}

export const path = {
  getmovies: (page = 1) =>
    `${moviesBaseUrl}/movie/popular?api_key=${moviesApiKey}&page=${page}`,
  getmoviedetail: (id) =>
    `${moviesBaseUrl}/movie/${id}?api_key=${moviesApiKey}`,
  getCastList:(id)=>
   `${moviesBaseUrl}/movie/${id}/credits?api_key=${moviesApiKey}`,
  searchmovies: (query, page = 1) =>
    `${moviesBaseUrl}/search/movie?api_key=${moviesApiKey}&query=${encodeURIComponent(query)}&page=${page}`,
  getmovierelated:(id)=>
   `${moviesBaseUrl}/movie/${id}/similar?api_key=${moviesApiKey}`,
  getmovievideo:(id)=>
    `${moviesBaseUrl}/movie/${id}/videos?api_key=${moviesApiKey}`,
  gettv: (page = 1) =>
    `${tvBaseUrl}/tv/popular?api_key=${moviesApiKey}&page=${page}`,
  gettvdetails: (id) =>
    `${tvBaseUrl}/tv/${id}?api_key=${moviesApiKey}`,
  gettvCast:(id)=>
`${tvBaseUrl}/tv/${id}/credits?api_key=${moviesApiKey}`,
  gettvrelated:(id)=>
`${tvBaseUrl}/tv/${id}/similar?api_key=${moviesApiKey}`,
  searchtv: (query, page = 1) =>
    `${tvBaseUrl}/search/tv?api_key=${moviesApiKey}&query=${encodeURIComponent(query)}&page=${page}`,
  gettvvideo:(id)=>
    `${tvBaseUrl}/tv/${id}/videos?api_key=${moviesApiKey}`,
};
