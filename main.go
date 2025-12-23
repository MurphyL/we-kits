package main

import (
	"context"
	"embed"

	"github.com/wailsapp/wails/v2"
	"github.com/wailsapp/wails/v2/pkg/logger"
	"github.com/wailsapp/wails/v2/pkg/options"
	"github.com/wailsapp/wails/v2/pkg/options/assetserver"

	"murph-kits/internal/drm"
	"murph-kits/internal/dsa"
)

//go:embed all:frontend/dist
var assets embed.FS

func main() {
	cryptoKit := &dsa.Codec{}
	drmInst := drm.NewRuntime()

	err := wails.Run(&options.App{
		Title:                    "开发者工具箱",
		Width:                    1024,
		Height:                   768,
		MinWidth:                 1024,
		MinHeight:                768,
		LogLevelProduction:       logger.ERROR,
		CSSDragProperty:          "--wails-draggable",
		CSSDragValue:             "drag",
		EnableDefaultContextMenu: false,
		// BackgroundColour:         &options.RGBA{R: 27, G: 38, B: 54, A: 1},
		AssetServer: &assetserver.Options{
			Assets: assets,
		},
		OnStartup: func(ctx context.Context) {

		},
		Bind: []interface{}{
			cryptoKit,
			drmInst,
		},
	})

	if err != nil {
		println("Error:", err.Error())
	}
}
