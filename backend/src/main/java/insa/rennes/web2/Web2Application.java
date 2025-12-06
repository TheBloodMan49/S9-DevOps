package insa.rennes.web2;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.PredefinedMotif;
import insa.rennes.web2.model.RecordScore;
import insa.rennes.web2.service.LeaderboardRepository;
import insa.rennes.web2.service.PredefinedGridsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;

import java.util.ArrayList;
import java.util.List;

@SpringBootApplication
public class Web2Application {

	@Autowired
	private PredefinedGridsRepository gridsRepository;
	@Autowired
	private LeaderboardRepository leaderboardRepository;

	public static final String FOLDER = "/dev/";

	public static void main(String[] args) {
		SpringApplication.run(Web2Application.class, args);
	}

	@EventListener(ApplicationReadyEvent.class)
	public void doSomethingAfterStartup() {
		PredefinedGrid predefinedGrid1 = new PredefinedGrid(1, "WebDev");

		Leaderboard leaderboardGrid1 = new Leaderboard(1);
		RecordScore score1 = new RecordScore();
		score1.setUuid(666);
		score1.setScore(25);
		score1.setPlayer("TheBloodMan");
		RecordScore score2 = new RecordScore();
		score2.setUuid(999);
		score2.setScore(37);
		score2.setPlayer("Deleranax");
		List<RecordScore> scores = new ArrayList<>();
		scores.add(score1);
		scores.add(score2);
		leaderboardGrid1.setScores(scores);

		this.leaderboardRepository.save(leaderboardGrid1);

		List<String> startingGrid1 = new ArrayList<>();
		startingGrid1.add(FOLDER + "angular.webp");
		startingGrid1.add(FOLDER + "gitlab.webp");
		startingGrid1.add(FOLDER + "java.webp");
		startingGrid1.add(FOLDER + "npm.webp");
		startingGrid1.add(FOLDER + "spring.webp");
		startingGrid1.add(FOLDER + "ts.webp");
		startingGrid1.add(FOLDER + "angular.webp");
		startingGrid1.add(FOLDER + "gitlab.webp");
		startingGrid1.add(FOLDER + "java.webp");
		startingGrid1.add(FOLDER + "npm.webp");
		startingGrid1.add(FOLDER + "spring.webp");
		startingGrid1.add(FOLDER + "ts.webp");
		startingGrid1.add(FOLDER + "angular.webp");
		startingGrid1.add(FOLDER + "gitlab.webp");
		startingGrid1.add(FOLDER + "java.webp");
		startingGrid1.add("");
		predefinedGrid1.setStartingGrid(startingGrid1);

		List<PredefinedMotif> motifs1 = new ArrayList<>();
		motifs1.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "ts.webp", FOLDER + "ts.webp")), 1));
		motifs1.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "java.webp", FOLDER + "spring.webp")), 2));
		motifs1.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "gitlab.webp", FOLDER + "angular.webp")), 3));
		predefinedGrid1.setMotifs(motifs1);

		this.gridsRepository.save(predefinedGrid1);

		PredefinedGrid predefinedGrid2 = new PredefinedGrid(2, "litteralementletpdeweb");
		this.leaderboardRepository.save(new Leaderboard(2));

		List<String> startingGrid2 = new ArrayList<>();
		startingGrid2.add(FOLDER + "angular.webp");
		startingGrid2.add(FOLDER + "gitlab.webp");
		startingGrid2.add(FOLDER + "java.webp");
		startingGrid2.add(FOLDER + "npm.webp");
		startingGrid2.add(FOLDER + "spring.webp");
		startingGrid2.add(FOLDER + "ts.webp");
		startingGrid2.add(FOLDER + "spring.webp");
		startingGrid2.add(FOLDER + "npm.webp");
		startingGrid2.add(FOLDER + "java.webp");
		startingGrid2.add(FOLDER + "gitlab.webp");
		startingGrid2.add(FOLDER + "angular.webp");
		startingGrid2.add(FOLDER + "ts.webp");
		startingGrid2.add("");
		startingGrid2.add(FOLDER + "java.webp");
		startingGrid2.add(FOLDER + "spring.webp");
		startingGrid2.add(FOLDER + "npm.webp");
		predefinedGrid2.setStartingGrid(startingGrid2);

		List<PredefinedMotif> motifs2 = new ArrayList<>();
		motifs2.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "java.webp", FOLDER + "java.webp")), 2));
		motifs2.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "spring.webp", FOLDER + "java.webp")), 3));
		motifs2.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "npm.webp", FOLDER + "ts.webp")), 2));
		predefinedGrid2.setMotifs(motifs2);

		this.gridsRepository.save(predefinedGrid2);

		PredefinedGrid predefinedGrid3 = new PredefinedGrid(3, "simplepourtestfront");
		this.leaderboardRepository.save(new Leaderboard(3));

		List<String> startingGrid3 = new ArrayList<>();
		startingGrid3.add(FOLDER + "angular.webp");
		startingGrid3.add(FOLDER + "gitlab.webp");
		startingGrid3.add(FOLDER + "java.webp");
		startingGrid3.add(FOLDER + "npm.webp");
		startingGrid3.add(FOLDER + "spring.webp");
		startingGrid3.add(FOLDER + "ts.webp");
		startingGrid3.add(FOLDER + "spring.webp");
		startingGrid3.add(FOLDER + "npm.webp");
		startingGrid3.add(FOLDER + "java.webp");
		startingGrid3.add(FOLDER + "gitlab.webp");
		startingGrid3.add(FOLDER + "angular.webp");
		startingGrid3.add(FOLDER + "ts.webp");
		startingGrid3.add("");
		startingGrid3.add(FOLDER + "java.webp");
		startingGrid3.add(FOLDER + "spring.webp");
		startingGrid3.add(FOLDER + "npm.webp");
		predefinedGrid3.setStartingGrid(startingGrid3);

		List<PredefinedMotif> motifs3 = new ArrayList<>();
		motifs3.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "java.webp", FOLDER + "java.webp")), 1));
		motifs3.add(new PredefinedMotif(new ArrayList<>(List.of(FOLDER + "spring.webp", FOLDER + "java.webp")), 1));
		predefinedGrid3.setMotifs(motifs3);
		this.gridsRepository.save(predefinedGrid3);
	}

}
