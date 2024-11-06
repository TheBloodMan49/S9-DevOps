package insa.rennes.web2.model;

import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@Entity
public class PredefinedMotif {
    @Id
    private int id;
    @ElementCollection
    private List<String> motif;
    private int nbTimes;
}
