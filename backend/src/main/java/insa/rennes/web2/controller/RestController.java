package insa.rennes.web2.controller;


import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.RecordScore;
import insa.rennes.web2.service.RestServices;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.server.ResponseStatusException;

@org.springframework.web.bind.annotation.RestController
@RequestMapping("api/v1/")
public class RestController {

    @Autowired
    private RestServices service;

    @PostMapping(path = "score/{boardId}", consumes = MediaType.APPLICATION_JSON_VALUE)
    public RecordScore postScore(@PathVariable("boardId") Integer boardId, @RequestBody RecordScore score) {
        if (boardId < 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }
        else {
            RecordScore scoreLeaderboard = service.addScore(boardId, score);
            if (scoreLeaderboard == null) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND);
            } else {
                return score;
            }
        }
    }

    @GetMapping(path = "leaderboards/{boardId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public Leaderboard getLeaderboard(@PathVariable("boardId") Integer boardId) {
        Leaderboard leaderboard = service.getLeaderboard(boardId);
        if (leaderboard == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        } else {
            return leaderboard;
        }
    }

    @GetMapping(path = "grids", produces = MediaType.APPLICATION_JSON_VALUE)
    public PredefinedGrid[] getPredefinedGrids() {
        PredefinedGrid[] predefinedGrids = service.getPredefinedGrids();
        if (predefinedGrids.length == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        } else {
            return predefinedGrids;
        }
    }
}
