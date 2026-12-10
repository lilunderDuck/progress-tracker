package main

import (
	"embed"
	"net/http"

	"toast/backend"
	"toast/backend/server/routes"
	"toast/duckutils/backend/app"
	"toast/duckutils/backend/app/native"
	"toast/duckutils/backend/carriage"
)

//go:embed build/dist/index.html build/dist/assets/*
var appAssets embed.FS

func main() {
	appInstance := app.NewApp()
	appInstance.Init(appAssets, "build/dist", "http://localhost:34540")
	// common.EnsureDirIsCreated(internals.DATA_DIRECTORY)
	// server := &http.Server{Addr: ":34540"}

	routes.RegisterAnimeTrackerRoute()
	routes.RegisterFilmTrackerRoute()

	carriage.Register("/openSavedLocation", func(res http.ResponseWriter, req *http.Request) {
		err := native.OpenExplorer(backend.DATA_DIRECTORY)
		if err != nil {
			carriage.ResponseInText(res, 500, "Failed to reveal saved data location")
			return
		}

		carriage.ResponseSuccess(res)
	})

	appInstance.Start(":34540")
}
