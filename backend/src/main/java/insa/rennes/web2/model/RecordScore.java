package insa.rennes.web2.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;
import lombok.Generated;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@Entity
public class RecordScore {
    @Id
    @Generated
    private int uuid;
    private int score;
    private String player;
}
