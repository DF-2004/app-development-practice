// https://transform.tools/json-to-typescript
export interface Movie {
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

interface MovieWithMetascore extends Movie {
    id: string,
    createdAt: Date,
    updatedAt: Date
}

