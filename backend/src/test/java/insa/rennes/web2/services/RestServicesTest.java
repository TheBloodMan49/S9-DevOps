package insa.rennes.web2.services;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.RecordScore;
import insa.rennes.web2.service.LeaderboardRepository;
import insa.rennes.web2.service.PredefinedGridsRepository;
import insa.rennes.web2.service.RestServices;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

public class RestServicesTest {

    private RestServices restServices;
    private PredefinedGridsRepository gridsRepository;
    private LeaderboardRepository leaderboardRepository;

    @BeforeEach
    void setUp() throws Exception {
        gridsRepository = mock(PredefinedGridsRepository.class);
        leaderboardRepository = mock(LeaderboardRepository.class);
        restServices = new RestServices();

        Field gridsField = RestServices.class.getDeclaredField("gridsRepository");
        gridsField.setAccessible(true);
        gridsField.set(restServices, gridsRepository);

        Field leaderboardField = RestServices.class.getDeclaredField("leaderboardRepository");
        leaderboardField.setAccessible(true);
        leaderboardField.set(restServices, leaderboardRepository);
    }

    @Test
    void testAddScoreLeaderboardNotFound() {
        when(leaderboardRepository.findById(anyInt())).thenReturn(Optional.empty());
        RecordScore result = restServices.addScore(1, new RecordScore());
        assertNull(result);
        verify(leaderboardRepository, never()).save(any());
    }

    @Test
    void testAddScoreLeaderboardFoundAndSorted() {
        RecordScore s1 = new RecordScore();
        s1.setScore(20);
        Leaderboard lb = new Leaderboard();
        lb.setScores(new ArrayList<>(List.of(s1)));

        when(leaderboardRepository.findById(anyInt())).thenReturn(Optional.of(lb));

        RecordScore newScore = new RecordScore();
        newScore.setScore(10);
        RecordScore result = restServices.addScore(1, newScore);

        assertEquals(newScore, result);
        ArgumentCaptor<Leaderboard> captor = ArgumentCaptor.forClass(Leaderboard.class);
        verify(leaderboardRepository).save(captor.capture());
        List<RecordScore> scores = captor.getValue().getScores();
        assertEquals(2, scores.size());
        assertTrue(scores.get(0).getScore() <= scores.get(1).getScore());
    }

    @Test
    void testAddScoreRemoveLastIfMoreThan5() {
        Leaderboard lb = new Leaderboard();
        List<RecordScore> scores = new ArrayList<>();
        for (int i = 0; i < 5; i++) {
            RecordScore s = new RecordScore();
            s.setScore(i * 10);
            scores.add(s);
        }
        lb.setScores(new ArrayList<>(scores));

        when(leaderboardRepository.findById(anyInt())).thenReturn(Optional.of(lb));

        RecordScore newScore = new RecordScore();
        newScore.setScore(100);
        restServices.addScore(1, newScore);

        verify(leaderboardRepository).save(any());
        assertEquals(5, lb.getScores().size());
    }

    @Test
    void testGetLeaderboardFound() {
        Leaderboard lb = new Leaderboard();
        when(leaderboardRepository.findById(anyInt())).thenReturn(Optional.of(lb));
        Leaderboard result = restServices.getLeaderboard(1);
        assertEquals(lb, result);
    }

    @Test
    void testGetLeaderboardNotFound() {
        when(leaderboardRepository.findById(anyInt())).thenReturn(Optional.empty());
        assertNull(restServices.getLeaderboard(1));
    }

    @Test
    void testGetPredefinedGridsNotEmpty() {
        PredefinedGrid grid = new PredefinedGrid();
        when(gridsRepository.findAll()).thenReturn(List.of(grid));
        PredefinedGrid[] result = restServices.getPredefinedGrids();
        assertEquals(1, result.length);
        assertEquals(grid, result[0]);
    }

    @Test
    void testGetPredefinedGridsEmpty() {
        when(gridsRepository.findAll()).thenReturn(List.of());
        PredefinedGrid[] result = restServices.getPredefinedGrids();
        assertEquals(0, result.length);
    }
}
