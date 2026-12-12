package routes

import (
	"toast/backend/server/trackers"
	"toast/backend/utils"
	"toast/duckutils/backend/carriage"
	"toast/duckutils/backend/common"
)

type GameEntryData struct {
	Name            string  `json:"name"                     validate:"required"`
	Id              string  `json:"id,omitempty"`
	PersonalRating  float64 `json:"personalRating,omitempty"`
	CurrentProgress int     `json:"currentProgress,omitempty"`
	Notes           string  `json:"notes,omitempty"`
}

func RegisterGameTrackerRoute() carriage.RouteCloseFn {
	closeFn := trackers.CreateTrackerRoute(
		func(incomingData *GameEntryData) (entryId string, rawData string, anyError error) {
			entryId = utils.GenerateRandomHexId(10)
			incomingData.Id = entryId
			rawData = common.StringifyJson(incomingData)
			return
		},
		trackers.CreateTrackerRouteOption{
			Name:       "game",
			DbFileName: "game.db",
		},
	)

	return closeFn
}
