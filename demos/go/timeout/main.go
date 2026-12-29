package main

import (
	"context"
	"fmt"
	"time"
)

// report has five slow steps. It looks at ctx before each one.
func report(ctx context.Context) error {
	for step := 1; step <= 5; step++ {
		select {
		case <-ctx.Done():
			return fmt.Errorf("stopped before step %d: %w", step, ctx.Err())
		case <-time.After(200 * time.Millisecond):
			fmt.Println("step", step, "done")
		}
	}
	return nil
}

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 700*time.Millisecond)
	defer cancel()

	if err := report(ctx); err != nil {
		fmt.Println(err)
	}
}
