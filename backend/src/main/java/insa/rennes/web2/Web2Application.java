package insa.rennes.web2;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.PredefinedMotif;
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

	public static void main(String[] args) {
		SpringApplication.run(Web2Application.class, args);
	}

	@EventListener(ApplicationReadyEvent.class)
	public void doSomethingAfterStartup() {
		PredefinedGrid predefinedGrid1 = new PredefinedGrid(1, "WebDev");
		this.leaderboardRepository.save(new Leaderboard(1));

		List<String> startingGrid1 = new ArrayList<>();
		startingGrid1.add("angular.webp");
		startingGrid1.add("gitlab.webp");
		startingGrid1.add("java.webp");
		startingGrid1.add("npm.webp");
		startingGrid1.add("spring.webp");
		startingGrid1.add("ts.webp");
		startingGrid1.add("angular.webp");
		startingGrid1.add("gitlab.webp");
		startingGrid1.add("java.webp");
		startingGrid1.add("npm.webp");
		startingGrid1.add("spring.webp");
		startingGrid1.add("ts.webp");
		startingGrid1.add("angular.webp");
		startingGrid1.add("gitlab.webp");
		startingGrid1.add("java.webp");
		startingGrid1.add("");
		predefinedGrid1.setStartingGrid(startingGrid1);

		List<PredefinedMotif> motifs1 = new ArrayList<>();
		motifs1.add(new PredefinedMotif(new ArrayList<>(List.of("ts.webp", "ts.webp")), 1));
		motifs1.add(new PredefinedMotif(new ArrayList<>(List.of("java.webp", "spring.webp")), 2));
		motifs1.add(new PredefinedMotif(new ArrayList<>(List.of("gitlab.webp", "angular.webp")), 3));
		predefinedGrid1.setMotifs(motifs1);

		this.gridsRepository.save(predefinedGrid1);

		PredefinedGrid predefinedGrid2 = new PredefinedGrid(2, "litteralementletpdeweb");
		this.leaderboardRepository.save(new Leaderboard(2));

		List<String> startingGrid2 = new ArrayList<>();
		startingGrid2.add("angular.webp");
		startingGrid2.add("gitlab.webp");
		startingGrid2.add("java.webp");
		startingGrid2.add("npm.webp");
		startingGrid2.add("spring.webp");
		startingGrid2.add("ts.webp");
		startingGrid2.add("spring.webp");
		startingGrid2.add("npm.webp");
		startingGrid2.add("java.webp");
		startingGrid2.add("gitlab.webp");
		startingGrid2.add("angular.webp");
		startingGrid2.add("ts.webp");
		startingGrid2.add("");
		startingGrid2.add("java.webp");
		startingGrid2.add("spring.webp");
		startingGrid2.add("npm.webp");
		predefinedGrid2.setStartingGrid(startingGrid2);

		List<PredefinedMotif> motifs2 = new ArrayList<>();
		motifs2.add(new PredefinedMotif(new ArrayList<>(List.of("java.webp", "java.webp")), 2));
		motifs2.add(new PredefinedMotif(new ArrayList<>(List.of("spring.webp", "java.webp")), 3));
		motifs2.add(new PredefinedMotif(new ArrayList<>(List.of("npm.webp", "ts.webp")), 2));
		predefinedGrid2.setMotifs(motifs2);

		this.gridsRepository.save(predefinedGrid2);
	}

}
