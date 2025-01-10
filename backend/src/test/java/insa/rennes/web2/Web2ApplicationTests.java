package insa.rennes.web2;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.RecordScore;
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

import java.util.List;

import static org.hamcrest.collection.IsCollectionWithSize.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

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
		leaderboard.setScores(scores);
		Mockito.when(services.getLeaderboard(1)).thenReturn(leaderboard);

		mvc.perform(get("/api/v1/leaderboards/1"))
			.andExpect(status().isOk())
			.andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
			.andExpect(jsonPath("$.scores", hasSize(2)))
			.andExpect(jsonPath("$.scores[0].player").value("TheBloodMan"))
			.andExpect(jsonPath("$.scores[1].player").value("Deleranax"));


		mvc.perform(get("/api/v2/public/todo/todo/get/2"))
				.andExpect(status().isNotFound());
	}

}
