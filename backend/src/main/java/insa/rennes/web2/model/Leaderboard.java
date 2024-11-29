package insa.rennes.web2.model;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@Entity
public class Leaderboard {
    @Id
    private int boardId;
    @OneToMany(cascade = CascadeType.ALL)
    private List<RecordScore> scores;

    public Leaderboard(int boardId) {
        this.boardId = boardId;
    }
}
