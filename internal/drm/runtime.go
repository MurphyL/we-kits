package drm

import "context"

func NewRuntime() *DynamicRuntime {
	return &DynamicRuntime{ctx: context.Background()}
}

type DynamicRuntime struct {
	ctx context.Context
}

func (d *DynamicRuntime) Execute() *Execution {
	ctx := context.Background()
	return &Execution{ctx}
}

func (d *DynamicRuntime) WithValue(key string, value any) *Execution {
	ctx := context.WithValue(d.ctx, key, value)
	return &Execution{ctx: ctx}
}

type Execution struct {
	ctx context.Context
}
