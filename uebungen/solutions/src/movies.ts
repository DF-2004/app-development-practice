
// 1. Erstelle ein Interface `IMovie` zu folgendem JSON-Format:
// ```json 
//     {
//     "Title": "Super",
//     "Year": "2010",
//     "Rated": "R",
//     "Released": "10 Jun 2011",
//     "Runtime": 96,
//     "Poster": "https://m.media-amazon.com/images/M/MV5BZTUzMDU3NWUtNjdlMy00MGQ3LTk2M2ItNWVhNTlhZjkyMDExXkEyXkFqcGc@._V1_SX300.jpg",
//     "Ratings": [
//         {
//             "Source": "Internet Movie Database",
//             "Value": "6.7/10"
//         }
//     ],
//     "Metascore": 50,
//     "imdbRating": 6.7,
//     "Response": true
// }
// ```

export interface IMovie {
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: number
  Poster: string
  Ratings: Rating[]
  Metascore: number
  imdbRating: number
  Response: boolean
}

export interface Rating {
  Source: string
  Value: string
}

// 2. **Extra**: Gibt es Tools, die dir diese Arbeit abnehmen können? IDE Plugins, Online-Tools?
// 3. Definiere ein Interface `IMovieWithMeta`, das IMovie erweitert um: `id, createdAt, updatedAt`
interface IMovieWithMeta extends IMovie {
    id: number,
    createdAt: Date;
    updatedAt: Date;
}
// 4. Schreibe eine Funktion, die ein `IMovie` nimmt und ein `IMovieWithMeta` 
// mit generierter id und aktuellen Timestamps zurückgibt
let idStart = 0
function generateMetadate (movie: IMovie) : IMovieWithMeta {
    return {...movie,
        id: idStart++,
        createdAt: new Date(),
        updatedAt: new Date()
    }
}
// 5. Schreibe Funktionen, die einen Array `IMovie[]` entgegen nehemen und folgendes zurückgeben:
//     - alle nach einem gegebenen Jahr `year`
//     - alle mit einem Metscore größer, als ein gegebener Score `score`
//     - die 3 mit dem höchten Metascroe
//     - den Durchschnittsscore aller Filme
//     - die Durchschnittsruntime aller Filme
//     - Durchschnittswerte als Tupel `[meanScore, meanRuntime]`
//     - Durchschnittswerte als Objekt `{meanScore: 10, meanRuntime: 10}`

function getAllFromYear(movies: IMovie[], year: number): IMovie[]{
    return movies.filter(m => m.Year == year.toString());
}
function getAllAboveScore(movies: IMovie[], score: number): IMovie[]{
    return movies.filter(m => m.Metascore > score);
}

function compareScore(a: IMovie, b: IMovie): number {
    return a.Metascore - b.Metascore;
}

function get3Highest(movies: IMovie[]): IMovie[]{
    return movies.sort(compareScore).slice(0,3);
}

function getScoreMean(movies: IMovie[]): number{
    return movies.map(m => m.Metascore).reduce((sum,nextScore) => sum + nextScore, 0) / movies.length;
}
function getRuntimeMean(movies: IMovie[]): number{
    return movies.map(m => m.Runtime).reduce((sum,netTime) => sum + netTime, 0) / movies.length;
}

function getMeans (movies: IMovie[]): [number, number]{
    return [
        getScoreMean(movies),
        getRuntimeMean(movies)
    ]
}

function getMeansObj (movies: IMovie[]): {meanScore: number, meanRuntime: number}{
    return {
        meanRuntime: getRuntimeMean(movies),
        meanScore: getScoreMean(movies)
    }
}

