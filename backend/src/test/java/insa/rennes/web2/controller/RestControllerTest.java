package insa.rennes.web2.controller;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.RecordScore;
import insa.rennes.web2.service.RestServices;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.lang.reflect.Field;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class RestControllerTest {

    private RestController restController;
    private RestServices service;

    @BeforeEach
    void setUp() throws Exception {
        service = mock(RestServices.class);
        restController = new RestController();

        Field field = RestController.class.getDeclaredField("service");
        field.setAccessible(true);
        field.set(restController, service);
    }

    @Test
    void testPostScoreInvalidBoardId() {
        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> restController.postScore(-1, new RecordScore()));
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatusCode());
    }

    @Test
    void testPostScoreLeaderboardNotFound() {
        when(service.addScore(anyInt(), any(RecordScore.class))).thenReturn(null);
        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> restController.postScore(1, new RecordScore()));
        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
    }

    @Test
    void testPostScoreSuccess() {
        RecordScore score = new RecordScore();
        when(service.addScore(anyInt(), any(RecordScore.class))).thenReturn(score);
        RecordScore result = restController.postScore(1, score);
        assertEquals(score, result);
        verify(service).addScore(1, score);
    }

    @Test
    void testGetLeaderboardNotFound() {
        when(service.getLeaderboard(anyInt())).thenReturn(null);
        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> restController.getLeaderboard(1));
        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
    }

    @Test
    void testGetLeaderboardSuccess() {
        Leaderboard lb = new Leaderboard();
        when(service.getLeaderboard(anyInt())).thenReturn(lb);
        Leaderboard result = restController.getLeaderboard(1);
        assertEquals(lb, result);
    }

    @Test
    void testGetPredefinedGridsEmpty() {
        when(service.getPredefinedGrids()).thenReturn(new PredefinedGrid[0]);
        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> restController.getPredefinedGrids());
        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
    }

    @Test
    void testGetPredefinedGridsSuccess() {
        PredefinedGrid[] grids = {new PredefinedGrid()};
        when(service.getPredefinedGrids()).thenReturn(grids);
        PredefinedGrid[] result = restController.getPredefinedGrids();
        assertArrayEquals(grids, result);
    }
}
