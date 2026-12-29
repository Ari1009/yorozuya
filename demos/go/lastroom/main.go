package main

import (
	"fmt"
	"sync"
	"sync/atomic"
	"time"
)

func main() {
	var booked atomic.Int32
	var wg sync.WaitGroup

	for _, guest := range []string{"Asha", "Ravi"} {
		wg.Go(func() {
			free := booked.Load() == 0        // 1. is the room free?
			time.Sleep(50 * time.Millisecond) //    the page is slow
			if free {
				booked.Add(1) // 2. book it
				fmt.Println(guest, "has booked the room")
			}
		})
	}

	wg.Wait()
	fmt.Println("bookings for one room:", booked.Load())
}
