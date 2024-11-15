package insa.rennes.web2.model;

import jakarta.persistence.OneToMany;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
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

    private String name;

    @ElementCollection
    private List<String> startingGrid;
    @OneToMany
    private List<PredefinedMotif> motifs;
}
