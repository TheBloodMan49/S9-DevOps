package insa.rennes.web2.service;

import insa.rennes.web2.model.PredefinedGrid;
import org.springframework.stereotype.Repository;
import org.springframework.data.repository.CrudRepository;

@Repository
public interface PredefinedGridsRepository extends CrudRepository<PredefinedGrid, Integer> {

}
