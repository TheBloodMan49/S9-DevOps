package insa.rennes.web2.service;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.PredefinedMotif;
import insa.rennes.web2.model.RecordScore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class RestServices {

    @Autowired
    private PredefinedGridsRepository gridsRepository;
    @Autowired
    private LeaderboardRepository leaderboardRepository;

    public RecordScore addScore(final int boardId, final RecordScore score) {
        //TODO
        return null;
    }

    public Leaderboard getLeaderboard(final int boardId) {
        Optional<Leaderboard> leaderboard = leaderboardRepository.findById(boardId);
        return leaderboard.orElse(null);
    }

    public PredefinedGrid[] getPredefinedGrids() {gridsRepository.findAll();
        List<PredefinedGrid> gridList = new ArrayList<>();
        gridsRepository.findAll().forEach(gridList::add);
        return gridList.toArray(new PredefinedGrid[0]);
    }
}
