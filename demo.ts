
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
    return [] as IMovie[];
  }

  async getDetail() {
    return {} as IMovie;
  }

  async getSearch() {
    return [] as IMovie[];
  }

  async parseIframe() {
    return "";
  }
}
