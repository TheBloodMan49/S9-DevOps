# API routes for the back-end

## POST /api/v1/score
- Request body (JSON) :
    - boardId (int)
    - score (RecordScore)

- Returns : 
    - 200 and the input score if valid
    - 400 if not valid

## GET /api/v1/leaderboards/${boardId}
- Returns :
    - 200 and the leaderboard for the board `boardId` as JSON if it exists
    - 404 if the board doesn't exist

## GET /api/v1/grids
- Returns:
    - 200 and the list of pre-existing grids as JSON
    - 404 if no grid exists