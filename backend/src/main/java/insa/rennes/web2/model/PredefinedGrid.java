package insa.rennes.web2.model;

import jakarta.persistence.CascadeType;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@Entity
public class PredefinedGrid {
    @Id
    private int boardId;

    private String name;

    @ElementCollection
    private List<String> startingGrid;
    @OneToMany(cascade = CascadeType.ALL)
    private List<PredefinedMotif> motifs;

    public PredefinedGrid(int boardId, String name) {
        this.boardId = boardId;
        this.name = name;
    }
}
