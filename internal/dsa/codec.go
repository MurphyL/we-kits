package dsa

/** 纯文本 - 编码/解码 **/
import (
	"context"
	"encoding/base64"
)

type Codec struct {
	ctx context.Context
}

func (a *Codec) Base64(plainText string) string {
	return base64.StdEncoding.EncodeToString([]byte(plainText))
}
