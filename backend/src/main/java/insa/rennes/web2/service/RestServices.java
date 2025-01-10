package insa.rennes.web2.service;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.RecordScore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;

@Service
public class RestServices {

    @Autowired
    private PredefinedGridsRepository gridsRepository;
    @Autowired
    private LeaderboardRepository leaderboardRepository;

    public RecordScore addScore(final int boardId, final RecordScore score) {
        Optional<Leaderboard> leaderboardOpt = this.leaderboardRepository.findById(boardId);
        if (leaderboardOpt.isEmpty()) {
            return null;
        }
        Leaderboard leaderboard = leaderboardOpt.get();
        List<RecordScore> scores = leaderboard.getScores();
        scores.add(score);
        scores.sort(Comparator.comparingInt(RecordScore::getScore));
        if (scores.size() > 5) {
            scores.removeLast();
        }
        leaderboard.setScores(scores);
        this.leaderboardRepository.save(leaderboard);
        return score;
    }

    public Leaderboard getLeaderboard(final int boardId) {
        Optional<Leaderboard> leaderboard = leaderboardRepository.findById(boardId);
        return leaderboard.orElse(null);
    }

    public PredefinedGrid[] getPredefinedGrids() {
        List<PredefinedGrid> gridList = new ArrayList<>();
        gridsRepository.findAll().forEach(gridList::add);
        return gridList.toArray(new PredefinedGrid[0]);
    }
}
