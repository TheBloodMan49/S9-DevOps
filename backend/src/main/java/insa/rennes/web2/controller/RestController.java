package insa.rennes.web2.controller;


import insa.rennes.web2.model.RecordScore;
import insa.rennes.web2.service.RestServices;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

@org.springframework.web.bind.annotation.RestController
@RequestMapping("api/v1/")
public class RestController {

    @Autowired
    private RestServices service;

    @PostMapping(path = "score", consumes = MediaType.APPLICATION_JSON_VALUE)
    public void postScore(int boardId, @RequestBody RecordScore score) {
        //TODO
    }

    @GetMapping(path = "leaderboards/{boardId}")
    public void getLeaderboard(@PathVariable("boardId") Integer boardId) {
        //TODO
    }

    @GetMapping(path = "grids", produces = MediaType.APPLICATION_JSON_VALUE)
    public void getPredefinedGrids() {
        //TODO
    }

}
