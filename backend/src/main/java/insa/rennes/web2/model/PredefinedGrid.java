package insa.rennes.web2.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@Entity
public class PredefinedGrid {
    @Id
    @GeneratedValue
    private int boardId;

    @ElementCollection
    private List<String> startingGrid;
    @OneToMany
    private List<PredefinedMotif> motifs;
}
