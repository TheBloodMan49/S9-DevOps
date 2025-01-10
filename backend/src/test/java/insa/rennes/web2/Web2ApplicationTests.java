package insa.rennes.web2;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.PredefinedMotif;
import insa.rennes.web2.model.RecordScore;
import insa.rennes.web2.service.LeaderboardRepository;
import insa.rennes.web2.service.PredefinedGridsRepository;
import insa.rennes.web2.service.RestServices;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;

import java.util.ArrayList;
import java.util.List;

import static insa.rennes.web2.Web2Application.FOLDER;

@SpringBootTest
class Web2ApplicationTests {

	@MockBean
	private LeaderboardRepository leaderboardRepository;
	@MockBean
	private PredefinedGridsRepository gridsRepository;

	@Autowired
	private RestServices restServices;

	PredefinedGrid predefinedGrid;
	Leaderboard leaderboard;
	RecordScore score1;
	RecordScore score2;
	List<String> startingGrid;
	List<RecordScore> scores;
	List<PredefinedMotif> motifs;

	@BeforeEach
	void setUp() {
		this.leaderboardRepository.deleteAll();
		this.gridsRepository.deleteAll();

		predefinedGrid = new PredefinedGrid(1, "WebDev");
		leaderboard = new Leaderboard(1);

		score1 = new RecordScore();
		score1.setUuid(666);
		score1.setScore(25);
		score1.setPlayer("TheBloodMan");

		score2 = new RecordScore();
		score2.setUuid(999);
		score2.setScore(37);
		score2.setPlayer("Deleranax");

		scores = List.of(score1, score2);
		leaderboard.setScores(scores);

		startingGrid = List.of(
				"/dev/angular.webp",
				"/dev/gitlab.webp",
				"/dev/java.webp",
				"/dev/npm.webp",
				"/dev/spring.webp",
				"/dev/ts.webp",
				"/dev/angular.webp",
				"/dev/gitlab.webp"
		);
		predefinedGrid.setStartingGrid(startingGrid);

		motifs.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "ts.webp", FOLDER + "ts.webp")), 1));
		motifs.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "java.webp", FOLDER + "spring.webp")), 2));
		motifs.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "gitlab.webp", FOLDER + "angular.webp")), 3));
		predefinedGrid.setMotifs(motifs);

		this.leaderboardRepository.save(leaderboard);
		this.gridsRepository.save(predefinedGrid);
	}

	@Test
	public void ???() {
	}

}
