package main

import (
	"fmt"
	"sync"
	"time"
)

func main() {
	queue := make(chan int, 3) // room for three waiting jobs
	var wg sync.WaitGroup

	for range 2 { // two workers
		wg.Go(func() {
			for job := range queue {
				time.Sleep(100 * time.Millisecond)
				fmt.Println("finished job", job)
			}
		})
	}

	for job := 1; job <= 10; job++ {
		select {
		case queue <- job:
		default:
			fmt.Println("too busy, refused job", job)
		}
		time.Sleep(20 * time.Millisecond)
	}

	close(queue)
	wg.Wait()
}
