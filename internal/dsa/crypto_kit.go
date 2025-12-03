package dsa

import (
	"context"
	"encoding/base64"
)

type CryptoKit struct {
	ctx context.Context
}

func (a *CryptoKit) Base64(plainText string) string {
	return base64.StdEncoding.EncodeToString([]byte(plainText))
}
