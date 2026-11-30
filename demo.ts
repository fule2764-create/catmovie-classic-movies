
export default class ClassicMovies implements Handle {
  getConfig() {
    return <Iconfig>{
      id: "classic-movies",
      name: "免费经典电影",
      api: "https://archive.org",
      nsfw: false,
      type: 1
    };
  }

  async getCategory() {
    return [
      { text: "经典电影", id: "movies" }
    ];
  }

  async getHome() {
    return <IMovie[]>[];
  }

  async getDetail() {
    return <IMovie>{};
  }

  async getSearch() {
    return <IMovie[]>[];
  }

  async parseIframe() {
    return "";
  }
}
