package routes

import (
	"toast/backend/server/trackers"
	"toast/backend/utils"
	"toast/duckutils/backend/carriage"
	"toast/duckutils/backend/common"
)

type ProgressEntryData struct {
	Name           string                `json:"name"                     validate:"required"`
	Category       ProgressEntryCategory `json:"category"`
	Id             string                `json:"id,omitempty"`
	PersonalRating float64               `json:"personalRating,omitempty"`
	Notes          string                `json:"notes,omitempty"`
}

type ProgressEntryCategory struct {
	Anime      ProgressEntryCategoryData `json:"anime,omitempty"`
	Manga      ProgressEntryCategoryData `json:"manga,omitempty"`
	LightNovel ProgressEntryCategoryData `json:"light_novel,omitempty"`
}

type ProgressEntryCategoryData struct {
	CurrentProgress int `json:"currentProgress,omitempty"`
}

func RegisterAnimeTrackerRoute() carriage.RouteCloseFn {
	closeFn := trackers.CreateTrackerRoute(
		func(incomingData *ProgressEntryData) (entryId string, rawData string, anyError error) {
			entryId = utils.GenerateRandomHexId(10)
			incomingData.Id = entryId
			rawData = common.StringifyJson(incomingData)
			return
		},
		trackers.CreateTrackerRouteOption{
			Name:       "anime",
			DbFileName: "anime.db",
		},
	)

	return closeFn
}
