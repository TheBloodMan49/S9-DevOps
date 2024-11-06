package insa.rennes.web2.service;

import insa.rennes.web2.model.Leaderboard;
import org.springframework.data.repository.CrudRepository;

public interface LeaderboardRepository extends CrudRepository<Leaderboard, Integer> {

}
