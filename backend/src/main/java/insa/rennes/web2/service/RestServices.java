package insa.rennes.web2.service;

import insa.rennes.web2.model.Leaderboard;
import insa.rennes.web2.model.PredefinedGrid;
import insa.rennes.web2.model.RecordScore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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
        //TODO
        return null;
    }

    public PredefinedGrid[] getPredefinedGrids() {
        //TODO
        return new PredefinedGrid[] {};
    }
}
