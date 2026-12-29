package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"strings"
)

const limit = 1 << 20 // 1 MB, like a NATS server out of the box

var errTooBig = errors.New("message is too big")

type Object struct {
	ID   string `json:"id"`
	Kind string `json:"kind"`
	Name string `json:"name"`
	Data string `json:"data,omitempty"`
}

func send(o Object) error {
	msg, err := json.Marshal(o)
	if err != nil {
		return err
	}
	if len(msg) > limit {
		return fmt.Errorf("%w: %d bytes", errTooBig, len(msg))
	}
	fmt.Println("sent", len(msg), "bytes")
	return nil
}

func sendDelete(o Object) error {
	err := send(o)
	if errors.Is(err, errTooBig) {
		fmt.Println(err)
		return send(Object{ID: o.ID, Kind: o.Kind, Name: o.Name})
	}
	return err
}

func main() {
	big := Object{"42", "ConfigMap", "settings", strings.Repeat("x", 2<<20)}
	if err := sendDelete(big); err != nil {
		fmt.Println("lost:", err)
	}
}
