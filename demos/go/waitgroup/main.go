package main

import (
	"errors"
	"fmt"
	"sync"
	"time"
)

func lookUp(city string) (int, error) {
	time.Sleep(100 * time.Millisecond)
	if city == "Atlantis" {
		return 0, errors.New("no such city: Atlantis")
	}
	return len(city), nil
}

func lookUpAll(cities []string) ([]int, error) {
	var wg sync.WaitGroup
	results := make([]int, len(cities))
	errs := make([]error, len(cities))

	for i, city := range cities {
		wg.Go(func() {
			results[i], errs[i] = lookUp(city)
		})
	}

	wg.Wait()
	return results, errors.Join(errs...)
}

func main() {
	start := time.Now()
	fmt.Println(lookUpAll([]string{"Mumbai", "Silchar", "Tokyo"}))
	fmt.Println(time.Since(start).Round(100 * time.Millisecond))
	fmt.Println(lookUpAll([]string{"Mumbai", "Atlantis"}))
}
