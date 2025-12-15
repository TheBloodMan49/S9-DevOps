package insa.rennes.web2;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.RecordScore;
import insa.rennes.web2.service.LeaderboardRepository;
import insa.rennes.web2.service.PredefinedGridsRepository;
import insa.rennes.web2.service.RestServices;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.springframework.test.web.servlet.MockMvc;

import java.lang.reflect.Field;
import java.util.List;

import static org.hamcrest.collection.IsCollectionWithSize.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(SpringExtension.class)
@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class Web2ApplicationTests {
    @Autowired
    private MockMvc mvc;

    @MockBean
    private RestServices services;

    @Test
    public void testGetLeaderboard() throws Exception {
        Leaderboard leaderboard = new Leaderboard(1);
        RecordScore score1 = new RecordScore();
        score1.setUuid(666);
        score1.setScore(25);
        score1.setPlayer("TheBloodMan");
        RecordScore score2 = new RecordScore();
        score2.setUuid(999);
        score2.setScore(37);
        score2.setPlayer("Deleranax");
        List<RecordScore> scores = List.of(score1, score2);
        Mockito.when(services.getLeaderboard(1)).thenReturn(leaderboard);

        mvc.perform(get("/api/v1/leaderboards/1"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON));
    }

    @Test
    void testGetPredefinedGridsAndPostScore() throws Exception {
        PredefinedGrid grid = new PredefinedGrid(1, "WebDev");
        Mockito.when(services.getPredefinedGrids()).thenReturn(new PredefinedGrid[]{grid});

        mvc.perform(get("/api/v1/grids"))
                .andExpect(status().isOk());

        Mockito.when(services.getPredefinedGrids()).thenReturn(new PredefinedGrid[]{});
        mvc.perform(get("/api/v1/grids"))
                .andExpect(status().isNotFound());

        RecordScore score = new RecordScore();
        score.setUuid(123);
        score.setPlayer("TestPlayer");
        score.setScore(50);
        Mockito.when(services.addScore(1, score)).thenReturn(score);

        mvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/api/v1/score/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"uuid\":123,\"player\":\"TestPlayer\",\"score\":50}"))
                .andExpect(status().isOk());

        Mockito.when(services.addScore(2, score)).thenReturn(null);

        mvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/api/v1/score/2")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"uuid\":123,\"player\":\"TestPlayer\",\"score\":50}"))
                .andExpect(status().isNotFound());
    }

    @Test
    void testDoSomethingAfterStartup() throws Exception {
        Web2Application app = new Web2Application();

        PredefinedGridsRepository gridsRepo = mock(PredefinedGridsRepository.class);
        LeaderboardRepository leaderboardRepo = mock(LeaderboardRepository.class);

        Field f1 = Web2Application.class.getDeclaredField("gridsRepository");
        f1.setAccessible(true);
        f1.set(app, gridsRepo);

        Field f2 = Web2Application.class.getDeclaredField("leaderboardRepository");
        f2.setAccessible(true);
        f2.set(app, leaderboardRepo);

        app.doSomethingAfterStartup();

        verify(gridsRepo, times(3)).save(any(PredefinedGrid.class));
        verify(leaderboardRepo, times(3)).save(any(Leaderboard.class));
    }
}
